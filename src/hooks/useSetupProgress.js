import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { localStore } from "@/lib/local-store";

export function useSetupProgress() {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["setup-progress"],
    queryFn: () => localStore.setupProgress.list(),
  });

  const mutation = useMutation({
    mutationFn: ({ stepKey, completed }) => localStore.setupProgress.set(stepKey, completed),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["setup-progress"] }),
  });

  const records = query.data ?? [];
  const byKey = records.reduce((acc, record) => {
    acc[record.step_key] = record;
    return acc;
  }, {});

  const isDone = (stepKey) => Boolean(byKey[stepKey]?.completed);
  const completedCount = records.filter((record) => record.completed).length;

  const toggle = (stepKey) => {
    const record = byKey[stepKey];
    mutation.mutate({ stepKey, id: record?.id, completed: !record?.completed });
  };

  return {
    isLoading: query.isLoading,
    completedCount,
    isDone,
    toggle,
  };
}