// Python preludes for linked list and tree exercises (Lessons 29 and 30).
// Pass one as `prelude` to mountExercise, with a `call` helper from it, e.g.
//   mountExercise(el, { fn: "reverse_list", prelude: LIST_PRELUDE, call: "_list_in_list_out", cases: [{ args: [[1, 2, 3]], expected: [3, 2, 1] }] })
// Test args and expected values stay plain JSON: a list is its values head first, and a tree is
// LeetCode's level-order list with null for a missing child. The helpers build the nodes, call the
// learner's function, and turn any returned nodes back into values, so the test lines read like LeetCode's.

const LIST_PRELUDE = String.raw`
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def _build_list(values, cycle_at=-1):
    dummy = ListNode()
    tail = dummy
    nodes = []
    for v in values:
        tail.next = ListNode(v)
        tail = tail.next
        nodes.append(tail)
    if 0 <= cycle_at < len(nodes):
        tail.next = nodes[cycle_at]
    return dummy.next

def _list_values(head):
    if head is not None and not hasattr(head, "next"):
        raise TypeError("Return the head node (a ListNode) or None, not " + type(head).__name__ + ".")
    out = []
    seen = set()
    while head is not None:
        if id(head) in seen:
            raise ValueError("The list you returned loops back on itself after " + str(out) + ". Some node's next still points backwards.")
        seen.add(id(head))
        out.append(head.val)
        head = head.next
    return out

def _list_in_list_out(fn, values, *rest):
    return _list_values(fn(_build_list(values), *rest))

def _two_lists_in_list_out(fn, a, b):
    return _list_values(fn(_build_list(a), _build_list(b)))

def _cycle_list_in(fn, values, pos):
    return fn(_build_list(values, pos))
`;

const TREE_PRELUDE = String.raw`
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def _build_tree(values):
    if not values or values[0] is None:
        return None
    root = TreeNode(values[0])
    queue = [root]
    q = 0
    i = 1
    while i < len(values):
        node = queue[q]
        q += 1
        if values[i] is not None:
            node.left = TreeNode(values[i])
            queue.append(node.left)
        i += 1
        if i < len(values) and values[i] is not None:
            node.right = TreeNode(values[i])
            queue.append(node.right)
        i += 1
    return root

def _tree_values(root):
    if root is not None and not hasattr(root, "left"):
        raise TypeError("Return the root node (a TreeNode) or None, not " + type(root).__name__ + ".")
    out = []
    queue = [root]
    q = 0
    while q < len(queue):
        node = queue[q]
        q += 1
        if node is None:
            out.append(None)
            continue
        if len(out) > 200000:
            raise ValueError("The tree you returned seems to loop back on itself.")
        out.append(node.val)
        queue.append(node.left)
        queue.append(node.right)
    while out and out[-1] is None:
        out.pop()
    return out

def _tree_in(fn, values, *rest):
    return fn(_build_tree(values), *rest)

def _tree_in_tree_out(fn, values):
    return _tree_values(fn(_build_tree(values)))

def _two_trees_in(fn, a, b):
    return fn(_build_tree(a), _build_tree(b))
`;
