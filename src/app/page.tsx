"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

type Record = {
  id?: string;
  hours: number;
  rate: number;
  total: number;
};

export default function Home() {
  const router = useRouter();

  const [hours, setHours] = useState(0);
  const [rate, setRate] = useState(0);
  const [total, setTotal] = useState<number | null>(null);
  const [history, setHistory] = useState<Record[]>([]);

  // 🔐 CHECK LOGIN
  useEffect(() => {
    async function checkUser() {
      const { data } = await supabase.auth.getUser();

      if (!data.user) {
        router.push("/login");
      }
    }

    checkUser();
  }, []);

  // 📥 BUSCAR HISTÓRICO
  async function fetchHistory() {
    const { data, error } = await supabase
      .from("work_entries")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Erro ao buscar:", error);
    } else {
      setHistory(data || []);
    }
  }

  // roda ao abrir página
  useEffect(() => {
    fetchHistory();
  }, []);

  // 💾 CALCULAR + SALVAR
  async function calculate() {
    const result = hours * rate;
    setTotal(result);

    const { error } = await supabase.from("work_entries").insert([
      {
        hours,
        rate,
        total: result,
      },
    ]);

    if (error) {
      console.error("Erro ao salvar:", error);
    } else {
      console.log("Salvo com sucesso");
      fetchHistory();
    }
  }

  return (
    <main style={{ padding: 20 }}>
      <h1>Work Tracker MVP</h1>

      <p>Registre suas horas de trabalho</p>

      <div style={{ marginTop: 20 }}>
        <input
          placeholder="Horas trabalhadas"
          type="number"
          onChange={(e) => setHours(Number(e.target.value))}
        />
      </div>

      <div style={{ marginTop: 10 }}>
        <input
          placeholder="Valor por hora (€)"
          type="number"
          onChange={(e) => setRate(Number(e.target.value))}
        />
      </div>

      <button style={{ marginTop: 20 }} onClick={calculate}>
        Calcular pagamento
      </button>

      {total !== null && (
        <h2 style={{ marginTop: 20 }}>
          Você deveria receber: €{total}
        </h2>
      )}

      {/* HISTÓRICO REAL */}
      {history.length > 0 && (
        <div style={{ marginTop: 40 }}>
          <h3>Histórico</h3>

          {history.map((item, index) => (
            <div key={item.id || index} style={{ marginTop: 10 }}>
              <p>
                {item.hours}h × €{item.rate} ={" "}
                <strong>€{item.total}</strong>
              </p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}