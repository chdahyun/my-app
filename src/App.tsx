import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Trash2, BookOpen, ListTodo, Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { ko } from "date-fns/locale";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Todo, DiaryEntry } from "./types";

export default function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [diaryEntries, setDiaryEntries] = useState<DiaryEntry[]>(() => {
    const saved = localStorage.getItem("diary");
    return saved ? JSON.parse(saved) : [];
  });

  const [newTodo, setNewTodo] = useState("");
  const [newDiary, setNewDiary] = useState({ title: "", content: "", date: format(new Date(), "yyyy-MM-dd") });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem("diary", JSON.stringify(diaryEntries));
  }, [diaryEntries]);

  const addTodo = (e: FormEvent) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    const todo: Todo = {
      id: crypto.randomUUID(),
      text: newTodo,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos([todo, ...todos]);
    setNewTodo("");
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const addDiary = (e: FormEvent) => {
    e.preventDefault();
    if (!newDiary.title.trim() || !newDiary.content.trim()) return;
    const entry: DiaryEntry = {
      id: crypto.randomUUID(),
      ...newDiary,
      createdAt: Date.now(),
    };
    setDiaryEntries([entry, ...diaryEntries]);
    setNewDiary({ title: "", content: "", date: format(new Date(), "yyyy-MM-dd") });
  };

  const deleteDiary = (id: string) => {
    setDiaryEntries(diaryEntries.filter(e => e.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#f5f5f0] text-zinc-900 font-sans selection:bg-zinc-200">
      <header className="max-w-2xl mx-auto pt-12 pb-8 px-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-serif font-bold tracking-tight text-zinc-800 mb-2">
            나의 기록
          </h1>
          <p className="text-zinc-500 font-medium">
            {format(new Date(), "yyyy년 M월 d일 EEEE", { locale: ko })}
          </p>
        </motion.div>
      </header>

      <main className="max-w-2xl mx-auto px-6 pb-24">
        <Tabs defaultValue="todos" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8 bg-zinc-200/50 p-1 rounded-xl">
            <TabsTrigger value="todos" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm transition-all">
              <ListTodo className="w-4 h-4 mr-2" />
              할일 목록
            </TabsTrigger>
            <TabsTrigger value="diary" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm transition-all">
              <BookOpen className="w-4 h-4 mr-2" />
              일기장
            </TabsTrigger>
          </TabsList>

          <TabsContent value="todos" className="mt-0 space-y-6">
            <Card className="border-none shadow-sm bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-serif">새로운 할일</CardTitle>
                <CardDescription>오늘 해야 할 일을 적어보세요.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={addTodo} className="flex gap-2">
                  <Input
                    placeholder="할 일을 입력하세요..."
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                    className="bg-zinc-50 border-zinc-200 focus-visible:ring-zinc-400 rounded-xl"
                  />
                  <Button type="submit" size="icon" className="bg-zinc-800 hover:bg-zinc-700 rounded-xl shrink-0">
                    <Plus className="w-5 h-5" />
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-3">
              <AnimatePresence mode="popLayout">
                {todos.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-12 text-zinc-400"
                  >
                    아직 할일이 없습니다.
                  </motion.div>
                ) : (
                  todos.map((todo) => (
                    <motion.div
                      key={todo.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="group flex items-center gap-3 p-4 bg-white rounded-2xl shadow-sm border border-transparent hover:border-zinc-200 transition-all">
                        <Checkbox
                          id={todo.id}
                          checked={todo.completed}
                          onCheckedChange={() => toggleTodo(todo.id)}
                          className="w-5 h-5 rounded-full border-zinc-300 data-[state=checked]:bg-zinc-800 data-[state=checked]:border-zinc-800"
                        />
                        <Label
                          htmlFor={todo.id}
                          className={`flex-1 text-base cursor-pointer transition-all ${
                            todo.completed ? "text-zinc-400 line-through" : "text-zinc-700"
                          }`}
                        >
                          {todo.text}
                        </Label>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => deleteTodo(todo.id)}
                          className="opacity-0 group-hover:opacity-100 text-zinc-400 hover:text-destructive hover:bg-destructive/5 rounded-xl transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </TabsContent>

          <TabsContent value="diary" className="mt-0 space-y-6">
            <Card className="border-none shadow-sm bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-serif">오늘의 기록</CardTitle>
                <CardDescription>오늘 하루는 어땠나요?</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date" className="text-xs uppercase tracking-wider text-zinc-500 font-semibold">날짜</Label>
                    <Input
                      id="date"
                      type="date"
                      value={newDiary.date}
                      onChange={(e) => setNewDiary({ ...newDiary, date: e.target.value })}
                      className="bg-zinc-50 border-zinc-200 focus-visible:ring-zinc-400 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="title" className="text-xs uppercase tracking-wider text-zinc-500 font-semibold">제목</Label>
                    <Input
                      id="title"
                      placeholder="제목을 입력하세요"
                      value={newDiary.title}
                      onChange={(e) => setNewDiary({ ...newDiary, title: e.target.value })}
                      className="bg-zinc-50 border-zinc-200 focus-visible:ring-zinc-400 rounded-xl"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="content" className="text-xs uppercase tracking-wider text-zinc-500 font-semibold">내용</Label>
                  <Textarea
                    id="content"
                    placeholder="내용을 입력하세요..."
                    value={newDiary.content}
                    onChange={(e) => setNewDiary({ ...newDiary, content: e.target.value })}
                    className="min-h-[120px] bg-zinc-50 border-zinc-200 focus-visible:ring-zinc-400 rounded-xl resize-none"
                  />
                </div>
                <Button onClick={addDiary} className="w-full bg-zinc-800 hover:bg-zinc-700 rounded-xl h-11">
                  기록하기
                </Button>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <AnimatePresence mode="popLayout">
                {diaryEntries.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-12 text-zinc-400"
                  >
                    아직 기록된 일기가 없습니다.
                  </motion.div>
                ) : (
                  diaryEntries.map((entry) => (
                    <motion.div
                      key={entry.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Card className="border-none shadow-sm bg-white rounded-2xl overflow-hidden group">
                        <CardHeader className="pb-2 flex flex-row items-start justify-between space-y-0">
                          <div className="space-y-1">
                            <div className="flex items-center text-xs text-zinc-400 font-medium tracking-wide">
                              <CalendarIcon className="w-3 h-3 mr-1" />
                              {format(new Date(entry.date), "yyyy년 M월 d일")}
                            </div>
                            <CardTitle className="text-xl font-serif text-zinc-800">{entry.title}</CardTitle>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => deleteDiary(entry.id)}
                            className="opacity-0 group-hover:opacity-100 text-zinc-400 hover:text-destructive hover:bg-destructive/5 rounded-xl transition-all"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </CardHeader>
                        <CardContent>
                          <p className="text-zinc-600 leading-relaxed font-serif text-lg whitespace-pre-wrap">
                            {entry.content}
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
