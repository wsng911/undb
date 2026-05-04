<script lang="ts">
  import { ContextMenu as ContextMenuPrimitive } from "bits-ui"

  type $$Props = ContextMenuPrimitive.Radio分组Props

  export let value: $$Props["value"] = undefined
</script>

<ContextMenuPrimitive.Radio分组 {...$$restProps} bind:value>
  <slot />
</ContextMenuPrimitive.Radio分组>
