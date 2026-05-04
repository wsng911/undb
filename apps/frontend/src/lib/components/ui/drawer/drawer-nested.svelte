<script lang="ts">
  import { Drawer as DrawerPrimitive } from "vaul-svelte"

  type $$Props = DrawerPrimitive.Props
  export let shouldScale返回ground: $$Props["shouldScale返回ground"] = true
  export let open: $$Props["open"] = false
  export let activeSnapPoint: $$Props["activeSnapPoint"] = undefined
</script>

<DrawerPrimitive.NestedRoot {shouldScale返回ground} bind:open bind:activeSnapPoint {...$$restProps}>
  <slot />
</DrawerPrimitive.NestedRoot>
