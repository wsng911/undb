<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements"
  import { cn } from "$lib/utils.js"

  type $$Props = HTMLAttributes<HTMLDivElement>

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<div class={cn("bg-primary/10 animate-pulse rounded-md", class名称)} {...$$restProps}></div>
