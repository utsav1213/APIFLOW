import { Hint } from "@/components/ui/hint"
import { Button } from "@base-ui/react"
import { UserPlus } from "lucide-react"

const InviteMember=()=>{


return (
    <>
    <Hint label="invite members">
<Button>
    <UserPlus className="size-4 text-emerald-400"/>
</Button>
</Hint>
    </>
)

}

export default InviteMember