<script lang="ts">
  import { getTable } from "$lib/store/table.store"
  import { Svelvet } from "svelvet"
  import TableNode from "./table-node.svelte"
  import { GetTableForeign数据表Store } from "$houdini"
  import { TableFactory } from "@undb/table"

  const table = getTable()

  const getForeign数据表Store = new GetTableForeign数据表Store()

  $: getForeign数据表Store.fetch({ variables: { tableId: $table.id.value } })

  $: foreign数据表DTO = $getForeign数据表Store.data?.tableForeign数据表 ?? []
  // @ts-ignore
  $: foreign数据表 = foreign数据表DTO.map((table) => new TableFactory().fromJSON(table))
</script>

<Svelvet controls minimap>
  <TableNode table={$table} position={{ x: 100, y: 50 }} />

  {#each foreign数据表 as table, index}
    {@const position = { x: ((index + 1) % 5) * 400, y: ((index + 1) / 5) * 400 }}
    <TableNode {table} {position} />
  {/each}
</Svelvet>
