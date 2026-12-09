let newFolderHandler = null;

export function registerNewFolderHandler(windowId, handler) {
  newFolderHandler = { windowId, handler };
  return () => {
    if (newFolderHandler?.windowId === windowId) newFolderHandler = null;
  };
}

export function requestNewFolder(windowId) {
  if (newFolderHandler && newFolderHandler.windowId === windowId) {
    newFolderHandler.handler();
    return true;
  }
  return false;
}
