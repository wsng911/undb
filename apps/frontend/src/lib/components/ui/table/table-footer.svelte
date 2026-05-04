<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements"
  import { cn } from "$lib/utils.js"

  type $$Props = HTMLAttributes<HTMLTableSectionElement>

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<tfoot class={cn("bg-primary text-primary-foreground font-medium", class名称)} {...$$restProps}>
  <slot />
</tfoot>
