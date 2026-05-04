<script lang="ts">
  import { DropdownMenu as DropdownMenuPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = DropdownMenuPrimitive.SeparatorProps

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<DropdownMenuPrimitive.Separator class={cn("bg-muted -mx-1 my-1 h-px", class名称)} {...$$restProps} />
