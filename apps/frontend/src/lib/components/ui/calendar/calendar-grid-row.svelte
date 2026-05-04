<script lang="ts">
  import { Calendar as CalendarPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = CalendarPrimitive.GridRowProps

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<CalendarPrimitive.GridRow class={cn("flex", class名称)} {...$$restProps}>
  <slot />
</CalendarPrimitive.GridRow>
