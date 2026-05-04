<script lang="ts">
  import { Calendar as CalendarPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = CalendarPrimitive.GridHeadProps

  let class名称: string | undefined | null = undefined
  export { class名称 as class }
</script>

<CalendarPrimitive.GridHead class={cn(class名称)} {...$$restProps}>
  <slot />
</CalendarPrimitive.GridHead>
