<script lang="ts">
  import DotsHorizontal from "svelte-radix/DotsHorizontal.svelte"
  import type { HTMLAttributes } from "svelte/elements"
  import { cn } from "$lib/utils.js"

  type $$Props = HTMLAttributes<HTMLSpanElement>

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<span aria-hidden class={cn("flex h-9 w-9 items-center justify-center", class名称)} {...$$restProps}>
  <DotsHorizontal class="h-4 w-4" />
  <span class="sr-only">More pages</span>
</span>
