import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { EnquiryInput } from '../backend';

export function useSubmitEnquiry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: EnquiryInput) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.submitEnquiry(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['enquiries'] });
    },
  });
}
