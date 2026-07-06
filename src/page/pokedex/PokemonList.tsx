import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";

import { fetchPokemonByType, fetchPokemonPage } from "../../api";
import { PokemonListTemplate } from "../../components/plantillas";
import { QUERY_KEYS } from "../../constans";
import { PokedexStackParamList, PokemonCardItem } from "../../types";

type Props = NativeStackScreenProps<PokedexStackParamList, "PokemonList">;

export default function PokemonList({ navigation }: Props) {
  const [nameFilter, setNameFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [typeVisibleCount, setTypeVisibleCount] = useState(20);

  const pokemonInfiniteQuery = useInfiniteQuery({
    queryKey: [QUERY_KEYS.pokemonList],
    initialPageParam: 0,
    queryFn: ({ pageParam }) => fetchPokemonPage({ pageParam }),
    getNextPageParam: (lastPage) => lastPage.nextOffset,
  });

  const pokemonByTypeQuery = useQuery({
    queryKey: [QUERY_KEYS.pokemonByType, typeFilter],
    queryFn: () => fetchPokemonByType(typeFilter),
    enabled: Boolean(typeFilter),
  });

  const allInfiniteItems = useMemo(() => {
    return (
      pokemonInfiniteQuery.data?.pages.flatMap((page) => page.results) ?? []
    );
  }, [pokemonInfiniteQuery.data?.pages]);

  const filteredTypeItems = useMemo(() => {
    const source = pokemonByTypeQuery.data ?? [];

    if (!nameFilter.trim()) {
      return source;
    }

    return source.filter((item) =>
      item.name.includes(nameFilter.trim().toLowerCase()),
    );
  }, [nameFilter, pokemonByTypeQuery.data]);

  const filteredInfiniteItems = useMemo(() => {
    if (!nameFilter.trim()) {
      return allInfiniteItems;
    }

    const normalizedName = nameFilter.trim().toLowerCase();
    return allInfiniteItems.filter((item) =>
      item.name.toLowerCase().includes(normalizedName),
    );
  }, [allInfiniteItems, nameFilter]);

  const listData: PokemonCardItem[] = useMemo(() => {
    if (typeFilter) {
      return filteredTypeItems.slice(0, typeVisibleCount);
    }

    return filteredInfiniteItems;
  }, [typeFilter, filteredTypeItems, typeVisibleCount, filteredInfiniteItems]);

  const isLoading =
    pokemonInfiniteQuery.isLoading ||
    (Boolean(typeFilter) && pokemonByTypeQuery.isLoading);

  const isRefreshing =
    pokemonInfiniteQuery.isRefetching || pokemonByTypeQuery.isRefetching;

  const isEmpty = !isLoading && listData.length === 0;

  const onRefresh = () => {
    if (typeFilter) {
      void pokemonByTypeQuery.refetch();
      setTypeVisibleCount(20);
      return;
    }

    void pokemonInfiniteQuery.refetch();
  };

  const onEndReached = () => {
    if (typeFilter) {
      if (typeVisibleCount < filteredTypeItems.length) {
        setTypeVisibleCount((prev) => prev + 20);
      }
      return;
    }

    if (
      !nameFilter.trim() &&
      pokemonInfiniteQuery.hasNextPage &&
      !pokemonInfiniteQuery.isFetchingNextPage
    ) {
      void pokemonInfiniteQuery.fetchNextPage();
    }
  };

  return (
    <PokemonListTemplate
      listData={listData}
      nameFilter={nameFilter}
      typeFilter={typeFilter}
      isLoading={isLoading}
      isRefreshing={isRefreshing}
      isEmpty={isEmpty}
      isFetchingNextPage={pokemonInfiniteQuery.isFetchingNextPage}
      onChangeNameFilter={setNameFilter}
      onSelectType={(value) => {
        setTypeFilter(value);
        setTypeVisibleCount(20);
      }}
      onPressPokemon={(item) =>
        navigation.navigate("PokemonDetails", {
          pokemonName: item.name,
          pokemonUrl: item.url,
        })
      }
      onRefresh={onRefresh}
      onEndReached={onEndReached}
    />
  );
}
