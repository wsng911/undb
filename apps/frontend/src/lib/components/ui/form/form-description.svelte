<script lang="ts">
  import * as FormPrimitive from "formsnap"
  import { cn } from "$lib/utils.js"

  type $$Props = FormPrimitive.描述Props
  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<FormPrimitive.描述
  class={cn("text-muted-foreground text-[0.8rem]", class名称)}
  {...$$restProps}
  let:descriptionAttrs
>
  <slot {descriptionAttrs} />
</FormPrimitive.描述>
