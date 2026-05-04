<script lang="ts">
  import { DropdownMenu as DropdownMenuPrimitive } from "bits-ui"

  type $$Props = DropdownMenuPrimitive.Radio分组Props

  export let value: $$Props["value"] = undefined
</script>

<DropdownMenuPrimitive.Radio分组 {...$$restProps} bind:value>
  <slot />
</DropdownMenuPrimitive.Radio分组>
