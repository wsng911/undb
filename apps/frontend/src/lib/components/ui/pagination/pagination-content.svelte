<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements"
  import { cn } from "$lib/utils.js"

  type $$Props = HTMLAttributes<HTMLUListElement>

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<ul class={cn("flex flex-row items-center gap-1", class名称)} {...$$restProps}>
  <slot />
</ul>
