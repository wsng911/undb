<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements"
  import { cn } from "$lib/utils.js"

  type $$Props = HTMLAttributes<HTMLTableSectionElement>

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<tbody class={cn(class名称)} {...$$restProps}>
  <slot />
</tbody>
