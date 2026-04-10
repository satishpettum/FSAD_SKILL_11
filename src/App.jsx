import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import LocalUserList from "./components/LocalUserList";
import UserList from "./components/UserList";
import FakePostList from "./components/FakePostList";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/local-users" element={<LocalUserList />} />
      <Route path="/users-api" element={<UserList />} />
      <Route path="/fake-posts" element={<FakePostList />} />
    </Routes>
  );
}

export default App;