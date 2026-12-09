import { useEffect, useState } from 'react';
import { getTree, subscribe } from '@/lib/fs';

export default function useFs() {
  const [tree, setTree] = useState(getTree);
  useEffect(() => subscribe(() => setTree(getTree())), []);
  return tree;
}
