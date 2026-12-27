/** The objects on the desk that open a story, in reading order. */
export const stories = ["diapason", "itsc", "inkwell", "espol"] as const;
export type Story = (typeof stories)[number];
