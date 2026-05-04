<script lang="ts">
  import { Select as SelectPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = SelectPrimitive.LabelProps

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<SelectPrimitive.Label class={cn("px-2 py-1.5 text-sm font-semibold", class名称)} {...$$restProps}>
  <slot />
</SelectPrimitive.Label>
