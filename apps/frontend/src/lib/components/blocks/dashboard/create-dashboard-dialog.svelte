<script lang="ts">
  import * as Dialog from "$lib/components/ui/dialog"
  import { CREATE_DASHBOARD_MODAL, closeModal, isModalOpen } from "$lib/store/modal.store"
  import 创建Dashboard from "./create-dialog.svelte"
  import { LL } from "@undb/i18n/client"

  export let dashboard名称s: string[]
</script>

<Dialog.Root
  open={$isModalOpen(CREATE_DASHBOARD_MODAL)}
  onOpenChange={(open) => {
    if (!open) {
      closeModal(CREATE_DASHBOARD_MODAL)
    }
  }}
>
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>{$LL.dashboard.create()}</Dialog.Title>

      <创建Dashboard {dashboard名称s} />
    </Dialog.Header>
  </Dialog.Content>
</Dialog.Root>
