import type { GreetingProps } from "@/types/user";
import React from "react"

function Greeting({user, age}:GreetingProps) {
  return (
    <div>
      안녕하세요, {user.name}입니다
      {age && <p>나이는 {age}살입니다</p>}
    </div>
  )
}

export default React.memo(Greeting);