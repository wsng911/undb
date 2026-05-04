<script lang="ts">
  import { Menubar as MenubarPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = MenubarPrimitive.LabelProps & {
    inset?: boolean
  }
  let class名称: $$Props["class"] = undefined
  export let inset: $$Props["inset"] = undefined
  export { class名称 as class }
</script>

<MenubarPrimitive.Label class={cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", class名称)} {...$$restProps}>
  <slot />
</MenubarPrimitive.Label>
