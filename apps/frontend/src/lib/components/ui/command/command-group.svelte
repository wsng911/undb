<script lang="ts">
  import { Command as CommandPrimitive } from "cmdk-sv"
  import { cn } from "$lib/utils.js"
  type $$Props = CommandPrimitive.分组Props

  let class名称: string | undefined | null = undefined
  export { class名称 as class }
</script>

<CommandPrimitive.分组
  class={cn(
    "text-foreground [&_[data-cmdk-group-heading]]:text-muted-foreground overflow-hidden p-1 [&_[data-cmdk-group-heading]]:px-2 [&_[data-cmdk-group-heading]]:py-1.5 [&_[data-cmdk-group-heading]]:text-xs [&_[data-cmdk-group-heading]]:font-medium",
    class名称,
  )}
  {...$$restProps}
>
  <slot />
</CommandPrimitive.分组>
