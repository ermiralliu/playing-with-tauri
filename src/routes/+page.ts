// import type { Actions } from "@sveltejs/kit";
// import { invoke } from "@tauri-apps/api/core";

// export const actions: Actions = {
//   greet: async ({request}) => {
//     const data = await request.formData();

//     const name = data.get('name') as string;
//     const greetMsg = await invoke("greet", { name });
//     return {
//       greetMsg
//     }
//   }
// } satisfies Actions;