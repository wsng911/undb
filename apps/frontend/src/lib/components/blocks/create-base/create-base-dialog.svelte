<script lang="ts">
  import * as Dialog from "$lib/components/ui/dialog"
  import { closeModal, CREATE_BASE_MODAL, isModalOpen, toggleModal } from "$lib/store/modal.store"
  import 创建Base from "./create-base.svelte"
  import { LL } from "@undb/i18n/client"

  export let base名称s: string[]
</script>

<Dialog.Root
  open={$isModalOpen(CREATE_BASE_MODAL)}
  onOpenChange={(open) => {
    if (!open) {
      closeModal(CREATE_BASE_MODAL)
    }
  }}
>
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>{$LL.base.createBase()}</Dialog.Title>
    </Dialog.Header>

    <创建Base {base名称s} />
  </Dialog.Content>
</Dialog.Root>
