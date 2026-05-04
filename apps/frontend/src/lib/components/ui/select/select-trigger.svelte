<script lang="ts">
  import { Select as SelectPrimitive } from "bits-ui"
  import Caret排序 from "svelte-radix/Caret排序.svelte"
  import { cn } from "$lib/utils.js"

  type $$Props = SelectPrimitive.TriggerProps
  type $$Events = SelectPrimitive.TriggerEvents

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<SelectPrimitive.Trigger
  class={cn(
    "border-input ring-offset-background placeholder:text-muted-foreground focus:ring-ring flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1",
    class名称,
  )}
  {...$$restProps}
>
  <slot />
  <div>
    <Caret排序 class="h-4 w-4 opacity-50" />
  </div>
</SelectPrimitive.Trigger>
