<script lang="ts">
  import Formula编辑or from "$lib/components/formula/formula-editor.svelte"
  import { FormulaField, type IFormulaFieldOption } from "@undb/table"

  export let option: IFormulaFieldOption = {
    fn: "",
  }

  export let field: FormulaField | undefined = undefined
</script>

<div class="space-y-2">
  <Formula编辑or bind:value={option.fn} {field} />
</div>
