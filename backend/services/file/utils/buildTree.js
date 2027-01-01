export const buildTree = (files, parentId = null) => {
  const tree = [];

  // Find all files and folders belonging to this parent
  const children = files.filter((file) => {
    const fileParentId = file.parentId
      ? file.parentId.toString()
      : null;

    const currentParentId = parentId
      ? parentId.toString()
      : null;

    return fileParentId === currentParentId;
  });

  for (const file of children) {
    const item = {
      _id: file._id,
      name: file.name,
      type: file.type,
      parentId: file.parentId,
      projectId: file.projectId,
      extension: file.extension,
      language: file.language,
      size: file.size,
      isDeleted: file.isDeleted,
      createdAt: file.createdAt,
      updatedAt: file.updatedAt,
    };

    // If the item is a folder, recursively build its children
    if (file.type === "folder") {
      item.children = buildTree(files, file._id);
    }

    tree.push(item);
  }

  // Folders first, then files
  tree.sort((a, b) => {
    if (a.type === "folder" && b.type === "file") return -1;
    if (a.type === "file" && b.type === "folder") return 1;

    return a.name.localeCompare(b.name);
  });

  return tree;
};