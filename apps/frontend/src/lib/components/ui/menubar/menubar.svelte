<script lang="ts">
  import { Menubar as MenubarPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = MenubarPrimitive.Props

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<MenubarPrimitive.Root
  class={cn("bg-background flex h-9 items-center space-x-1 rounded-md border p-1 shadow-sm", class名称)}
>
  <slot />
</MenubarPrimitive.Root>
