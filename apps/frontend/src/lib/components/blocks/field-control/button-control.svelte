<script lang="ts">
  import { createMutation, useQueryClient } from "@tanstack/svelte-query"
  import { ButtonField, FieldIdVo, FieldValueFactory, RecordDO } from "@undb/table"
  import { toast } from "svelte-sonner"
  import { Button } from "$lib/components/ui/button"
  import { LoaderCircleIcon } from "lucide-svelte"
  import { getTable } from "$lib/store/table.store"
  import { gridViewStore } from "../grid-view/grid-view.store"
  import { get记录Store } from "$lib/store/records.store"
  import { getDataService, getIsLocal } from "$lib/store/data-service.store"
  import { getIsPlayground } from "$lib/store/playground.svelte"

  export let tableId: string
  export let field: ButtonField
  export let recordId: string
  export let record: RecordDO | undefined

  const table = getTable()

  const client = useQueryClient()
  const recordsStore = get记录Store()

  const dataService = getDataService()

  const updateCell = createMutation({
    mutationKey: ["record", tableId, field.id.value, recordId],
    mutationFn: dataService.records.updateRecord,
    async onSuccess(data, variables, context) {
      gridViewStore.exit编辑ing()
      await recordsStore?.invalidateRecord(dataService, $table, recordId)
      await client.invalidateQueries({ queryKey: [recordId, "get"] })
    },
    onError(error: Error) {
      toast.error(error.message)
    },
  })

  function handleClick(e: Event) {
    e.stopPropagation()
    const option = field.option.into(undefined)
    if (!option) return
    const action = option.action
    if (!action.values.length) return

    for (const value of action.values) {
      if (!value.field) continue
      const field = $table.schema.getFieldById(new FieldIdVo(value.field)).unwrap()
      if (record) {
        record.values.setValue(field.id, FieldValueFactory.fromJSON(field, value.value ?? null).unwrap())
      }
    }
  }
</script>

<div class={$$restProps.class}>
  <Button disabled={$updateCell.isPending} on:click={handleClick} variant="outline" class="w-full" size="sm">
    {#if $updateCell.isPending}
      <LoaderCircleIcon class名称="h-5 w-5 animate-spin" />
    {:else}
      {field.label ?? "Button"}
    {/if}
  </Button>
</div>
