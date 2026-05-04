<script lang="ts">
  import type { Label as LabelPrimitive } from "bits-ui"
  import { getFormControl } from "formsnap"
  import { Label } from "$lib/components/ui/label/index.js"
  import { cn } from "$lib/utils.js"

  type $$Props = LabelPrimitive.Props

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }

  const { labelAttrs } = getFormControl()
</script>

<Label {...$labelAttrs} class={cn("data-[fs-error]:text-destructive", class名称)} {...$$restProps}>
  <slot {labelAttrs} />
</Label>
