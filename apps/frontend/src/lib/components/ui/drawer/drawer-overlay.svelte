<script lang="ts">
  import { Drawer as DrawerPrimitive } from "vaul-svelte"
  import { cn } from "$lib/utils.js"

  type $$Props = DrawerPrimitive.OverlayProps

  export let el: $$Props["el"] = undefined
  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<DrawerPrimitive.Overlay bind:el class={cn("fixed inset-0 z-50 bg-black/80", class名称)} {...$$restProps}>
  <slot />
</DrawerPrimitive.Overlay>
