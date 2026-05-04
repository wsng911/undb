<script lang="ts">
  import { Accordion as AccordionPrimitive } from "bits-ui"
  import { slide } from "svelte/transition"
  import { cn } from "$lib/utils.js"

  type $$Props = AccordionPrimitive.ContentProps

  let class名称: $$Props["class"] = undefined
  export let transition: $$Props["transition"] = slide
  export let transitionConfig: $$Props["transitionConfig"] = {
    duration: 200,
  }

  export { class名称 as class }
</script>

<AccordionPrimitive.Content
  class={cn("overflow-hidden text-sm", class名称)}
  {transition}
  {transitionConfig}
  {...$$restProps}
>
  <div class="pb-0 pt-0">
    <slot />
  </div>
</AccordionPrimitive.Content>
