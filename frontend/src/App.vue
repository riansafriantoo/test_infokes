<template>
    <div style="height:100vh; display:flex; flex-direction:column;">
        <header style="padding:8px; border-bottom:1px solid #ddd">Windows Explorer - Demo</header>
            <div style="flex:1; display:flex;">
                <div style="width:320px; border-right:1px solid #ddd; overflow:auto; padding:8px;">
                    <FolderTree :tree="tree" @select="onSelect" />
                </div>
                <div style="flex:1; padding:12px; overflow:auto;">
                    <FolderList :folderId="selectedId" :children="rightChildren" :files="rightFiles" />
                </div>
            </div>
    </div>
</template>


<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue';
import FolderTree from './components/FolderTree.vue';
import FolderList from './components/FolderList.vue';
import { fetchAllFolders, fetchChildren, fetchFiles, type Folder } from './services/api';


type TreeNode = Folder & { children?: TreeNode[] };


export default defineComponent({
    components: { FolderTree, FolderList },
    setup() {
            const tree = ref<TreeNode[]>([]);
            const selectedId = ref<number | null>(null);
            const rightChildren = ref<Folder[]>([]);
            const rightFiles = ref<any[]>([]);


function buildTree(flat: Folder[]) {
    const map = new Map<number, TreeNode>();
    const roots: TreeNode[] = [];

    flat.forEach(f => map.set(f.id, { ...f, children: [] }));

    for (const node of map.values()) {
        if (node.parent_id == null) roots.push(node);
        else {
            const parent = map.get(node.parent_id);
        if (parent) parent.children!.push(node);
        }
    }

    function sortRec(nodes: TreeNode[]) {
        nodes.sort((a, b) => a.name.localeCompare(b.name));
        nodes.forEach(n => n.children && sortRec(n.children!));
    }
    sortRec(roots);
    return roots;
}


onMounted(async () => {
    const all = await fetchAllFolders();
    tree.value = buildTree(all);
});


async function onSelect(id: number) {
</script>