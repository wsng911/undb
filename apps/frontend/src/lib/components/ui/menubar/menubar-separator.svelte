<script lang="ts">
  import { Menubar as MenubarPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = MenubarPrimitive.SeparatorProps
  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<MenubarPrimitive.Separator class={cn("bg-muted -mx-1 my-1 h-px", class名称)} {...$$restProps} />
