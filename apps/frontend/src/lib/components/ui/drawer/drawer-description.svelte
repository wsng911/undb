<script lang="ts">
  import { Drawer as DrawerPrimitive } from "vaul-svelte"
  import { cn } from "$lib/utils.js"

  type $$Props = DrawerPrimitive.描述Props

  export let el: $$Props["el"] = undefined
  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<DrawerPrimitive.描述 bind:el class={cn("text-muted-foreground text-sm", class名称)} {...$$restProps}>
  <slot />
</DrawerPrimitive.描述>
