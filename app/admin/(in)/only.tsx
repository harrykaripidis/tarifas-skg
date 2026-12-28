'use client';
// What only an admin finds on a page: the buttons and forms that change something. A reader would press them in vain, for the server refuses (lib/admin.ts). So this hides, and guards nothing: what a reader may not know, such as the code of a pass, must not be handed to it in the first place.
import { type ReactNode, createContext, useContext } from 'react';

const Edits = createContext(false);
/** Around all of the panel, once. */
export const Rights = ({ edits, children }: { edits: boolean; children: ReactNode }) => <Edits value={edits}>{children}</Edits>;
/** Whether whoever looks at this may change things. */
export const useEdits = () => useContext(Edits);
export const Only = ({ children }: { children: ReactNode }) => useEdits() && children;
