<script lang="ts">
  import * as FormPrimitive from "formsnap"
  import { cn } from "$lib/utils.js"

  type $$Props = FormPrimitive.LegendProps

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<FormPrimitive.Legend
  {...$$restProps}
  class={cn("data-[fs-error]:text-destructive text-sm font-medium leading-none", class名称)}
  let:legendAttrs
>
  <slot {legendAttrs} />
</FormPrimitive.Legend>
