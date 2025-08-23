import { toast } from "@backpackapp-io/react-native-toast";

export const showToast = (type: string, msg?: string) => {
  switch (type) {
    case "success":
      toast.success(` ${msg ? msg : "✅ Sign up successful!"}`, {
        duration: 3000,
      });
      break;
    case "code":
      toast.success(`  ${msg ? msg : "✅  code verified successfully"}`, {
        duration: 3000,
      });
      break;
    case "error":
      toast.error(`  ${msg ? msg : "❌ Something went wrong"}`, {
        duration: 3000,
      });
      break;
    default:
      toast("ℹ️ Just an info message", {
        duration: 3000,
      }); // default
  }
};
