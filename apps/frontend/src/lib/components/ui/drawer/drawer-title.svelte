<script lang="ts">
  import { Drawer as DrawerPrimitive } from "vaul-svelte"
  import { cn } from "$lib/utils.js"

  type $$Props = DrawerPrimitive.TitleProps

  export let el: $$Props["el"] = undefined
  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<DrawerPrimitive.Title
  bind:el
  class={cn("text-lg font-semibold leading-none tracking-tight", class名称)}
  {...$$restProps}
>
  <slot />
</DrawerPrimitive.Title>
