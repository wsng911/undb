<script lang="ts">
  import type { IColors, IOption名称 } from "@undb/table"
  import { Input } from "$lib/components/ui/input"
  import ColorPicker from "$lib/components/ui/color-picker/color-picker.svelte"
  import type { Props } from "$lib/components/ui/color-picker"

  export let color: IColors
  export let name: IOption名称
  export let disabled: boolean = false

  export let onColorChange: Props["onColorChange"] = undefined
  export let on名称Change: ((name: string) => void) | undefined = undefined
</script>

<div class="flex flex-1 items-center gap-2">
  <ColorPicker
    {disabled}
    bind:value={color}
    onColorChange={(value) => {
      onColorChange?.(value)
      color = value
    }}
  />
  <Input
    {disabled}
    class="bg-background text-xs"
    bind:value={name}
    autofocus
    on:input={(v) => on名称Change?.(v.target.value)}
  />
</div>
