import './App.css'
import type { User } from './types/user'
import { Greeting, LoginForm } from './components'
import usePosts from './hooks/usePosts'
import { Post } from './types/api';

function App() {

  const {posts, loading} = usePosts()

  const yan:User = {
    id: 1,
    name: "기마얀",
    email: "yan@ive.com",
    isActive: true,
  }

  // User 를 값으로 갖는 배열 선언
  const ive:User[] = [
    {
      id: 1,
      name: "기마얀",
      email: "yan@ive.com",
      isActive: true,
    },
    {
      id: 2,
      name: "장원영",
      email: "jang@ive.com",
      isActive: false,
    }
  ]

  return (
    <div>
      <LoginForm />
      <h1>User 정보</h1>
      <ul>
        <li>{yan.id}</li>
        <li>{yan.name}</li>
        <li>{yan.email}</li>
        <li>{yan.isActive? 'TRUE': 'FALSE'}</li>
      </ul>
      <hr />
      <h1>Ive Member</h1>
     
        {ive.map((member) => (
          <ul key={member.id}>
            <li>{member.id}</li>
            <li>{member.name}</li>
            <li>{member.email}</li>
            <li>{member.isActive? 'TRUE': 'FALSE'}</li>
          </ul>
        ))}
      
      <hr />
      <h1>컴포넌트 넣기</h1>
      <Greeting user={yan} age={27} />
    </div>
  )
}

export default App
