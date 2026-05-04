<script lang="ts">
  import { createMutation } from "@tanstack/svelte-query"
  import { ButtonField, FieldIdVo, RecordDO } from "@undb/table"
  import { toast } from "svelte-sonner"
  import { gridViewStore } from "../grid-view.store"
  import { Button } from "$lib/components/ui/button"
  import { LoaderCircleIcon } from "lucide-svelte"
  import { get记录Store } from "$lib/store/records.store"
  import { getTable } from "$lib/store/table.store"
  import * as AlertDialog from "$lib/components/ui/alert-dialog"
  import FieldPicker from "../../field-picker/field-picker.svelte"
  import FieldControl from "../../field-control/field-control.svelte"
  import { LL } from "@undb/i18n/client"
  import { getDataService } from "$lib/store/data-service.store"

  export let tableId: string
  export let field: ButtonField
  export let recordId: string
  export let record: RecordDO | undefined
  export let readonly = false

  const table = getTable()
  const recordsStore = get记录Store()

  const dataService = getDataService()

  const trigger = createMutation({
    mutationKey: ["record", tableId, field.id.value, recordId, "trigger"],
    mutationFn: dataService.records.triggerRecordButton,
    async onSuccess(data, variables, context) {
      gridViewStore.exit编辑ing()
      await recordsStore?.invalidateRecord(dataService, $table, recordId)
    },
    onError(error: Error) {
      toast.error(error.message)
    },
  })

  function handleClick() {
    if (field.should确认) {
      confirm = true
    } else {
      handleUpdate()
    }
  }

  function handleUpdate() {
    $trigger.mutate({
      tableId,
      recordId,
      field: field.id.value,
    })
  }

  $: disabled = record ? field.getIsDisabled($table, record) : false

  let confirm = false
</script>

<div class={$$restProps.class}>
  <Button disabled={$trigger.isPending || disabled} on:click={handleClick} size="xs" variant="outline">
    {#if $trigger.isPending}
      <LoaderCircleIcon class名称="h-2 w-2 animate-spin" />
    {:else}
      {field.label ?? "Button"}
    {/if}
  </Button>
</div>

<AlertDialog.Root bind:open={confirm}>
  <AlertDialog.Content>
    <AlertDialog.Header>
      <AlertDialog.Title>{$LL.table.record.button.confirmToUpdate()}</AlertDialog.Title>
      <AlertDialog.描述>{$LL.table.record.button.confirmToUpdate描述()}</AlertDialog.描述>
    </AlertDialog.Header>

    {#if field.option.isSome()}
      {#each field.option.unwrap().action.values as value}
        {@const field = value.field ? $table.schema.getFieldById(new FieldIdVo(value.field)).unwrap() : undefined}
        <div class="flex items-center gap-2">
          <FieldPicker value={value.field} disabled />
          {#if field}
            <FieldControl
              class="text-xs"
              placeholder="Value to update..."
              value={value.value}
              {field}
              disabled
              readonly
              tableId={$table.id.value}
            />
          {/if}
        </div>
      {/each}
    {/if}

    <AlertDialog.Footer>
      <AlertDialog.取消 on:click={() => (confirm = false)}>{$LL.common.cancel()}</AlertDialog.取消>
      <AlertDialog.Action disabled={readonly || $trigger.isPending} on:click={handleUpdate}
        >{$LL.common.continue()}</AlertDialog.Action
      >
    </AlertDialog.Footer>
  </AlertDialog.Content>
</AlertDialog.Root>
