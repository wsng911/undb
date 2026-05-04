<script lang="ts">
  import * as AlertDialog from "$lib/components/ui/alert-dialog"
  import { DUPLICATE_RECORD_MODAL, toggleModal, modal, closeModal } from "$lib/store/modal.store"
  import { queryParam } from "sveltekit-search-params"
  import { createMutation, useQueryClient } from "@tanstack/svelte-query"
  import { getTable } from "$lib/store/table.store"
  import { trpc } from "$lib/trpc/client"
  import { toast } from "svelte-sonner"
  import { LL } from "@undb/i18n/client"

  const table = getTable()

  const duplicateRecordId = queryParam("duplicateRecordId")

  const client = useQueryClient()
  const duplciateRecordMutation = createMutation({
    mutationFn: trpc.record.duplicate.mutate,
    onError() {
      toast.error($LL.table.record.failedToDuplicateRecord())
    },
    async onSuccess() {
      await client.invalidateQueries({
        queryKey: ["records", $table.id.value],
      })
    },
    onSettled() {
      closeModal(DUPLICATE_RECORD_MODAL)
      $duplicateRecordId = null
    },
  })

  const duplicateRecord = () => {
    if (!$duplicateRecordId) return

    $duplciateRecordMutation.mutate({
      tableId: $table.id.value,
      id: $duplicateRecordId,
    })
  }
</script>

<AlertDialog.Root
  open={$modal?.includes(DUPLICATE_RECORD_MODAL)}
  onOpenChange={() => {
    toggleModal(DUPLICATE_RECORD_MODAL)
    $duplicateRecordId = null
  }}
>
  <AlertDialog.Content>
    <AlertDialog.Header>
      <AlertDialog.Title>{$LL.table.record.confirmDuplicateRecord()}</AlertDialog.Title>
      <AlertDialog.描述>
        {$LL.table.record.confirmDuplicateRecord描述()}
      </AlertDialog.描述>
    </AlertDialog.Header>
    <AlertDialog.Footer>
      <AlertDialog.取消
        on:click={() => {
          toggleModal(DUPLICATE_RECORD_MODAL)
          $duplicateRecordId = null
        }}
      >
        {$LL.common.cancel()}
      </AlertDialog.取消>
      <AlertDialog.Action
        on:click={() => {
          duplicateRecord()
        }}
      >
        {$LL.common.continue()}
      </AlertDialog.Action>
    </AlertDialog.Footer>
  </AlertDialog.Content>
</AlertDialog.Root>
