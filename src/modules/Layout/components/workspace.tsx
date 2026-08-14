
import { Button } from "@/components/ui/button";
import { Hint } from "@/components/ui/hint";
import { Loader, Plus, User } from "lucide-react";
const Workspace=()=>{
    return(<>  <Hint label="Change Workspace">
    <div className="p-2 flex flex-row justify-between items-center">
              <span className="text-sm font-semibold text-zinc-600">My Workspaces</span>
              <Button size="icon" variant="outline">
                <Plus size={16} className="text-indigo-400" />
              </Button>
            </div>
  </Hint>
  </>
    )
}
export default Workspace