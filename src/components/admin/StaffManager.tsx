'use client';

import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';

interface Staff {
  id: string;
  email: string;
  name: string;
  role: 'ADMIN' | 'MANAGER' | 'SALE';
  isActive: boolean;
  lastLoginAt: string | null;
}

export function StaffManager() {
  const [list, setList] = useState<Staff[]>([]);
  const [msg, setMsg] = useState('');
  const [form, setForm] = useState({ email: '', name: '', password: '', role: 'SALE' as 'MANAGER' | 'SALE' });

  const load = async () => {
    const res = await fetch('/api/admin/staff');
    const data = await res.json();
    if (data.success) setList(data.data);
    else setMsg(data.message || 'Không tải được danh sách');
  };

  useEffect(() => { load(); }, []);

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg('');
    const res = await fetch('/api/admin/staff', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (data.success) {
      setMsg('✅ Đã cấp tài khoản. Hãy gửi mật khẩu cho nhân viên qua kênh riêng.');
      setForm({ email: '', name: '', password: '', role: 'SALE' });
      load();
    } else setMsg('❌ ' + (data.message || 'Lỗi'));
  };

  const patch = async (id: string, body: object, okMsg: string) => {
    const res = await fetch('/api/admin/staff', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, ...body }),
    });
    const data = await res.json();
    setMsg(data.success ? '✅ ' + okMsg : '❌ ' + (data.message || 'Lỗi'));
    load();
  };

  const resetPw = (s: Staff) => {
    const pw = window.prompt(`Nhập mật khẩu MỚI cho ${s.email} (tối thiểu 10 ký tự):`);
    if (pw) patch(s.id, { password: pw }, 'Đã cấp lại mật khẩu');
  };

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-slate-200 p-5">
        <h3 className="text-base font-black text-slate-900">Cấp tài khoản nhân viên (chỉ Super Admin)</h3>
        <p className="text-xs text-slate-500 mb-4">Nhân viên quên mật khẩu phải báo Super Admin để cấp lại tại đây.</p>
        <form onSubmit={create} className="grid grid-cols-1 md:grid-cols-5 gap-3 text-xs">
          <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="h-10 px-3 rounded-lg border border-slate-200" />
          <input required placeholder="Họ tên" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="h-10 px-3 rounded-lg border border-slate-200" />
          <input required type="text" minLength={10} placeholder="Mật khẩu (≥10 ký tự)" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="h-10 px-3 rounded-lg border border-slate-200" />
          <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as 'MANAGER' | 'SALE' })} className="h-10 px-3 rounded-lg border border-slate-200">
            <option value="SALE">Sale</option>
            <option value="MANAGER">Manager</option>
          </select>
          <Button type="submit" variant="primary" size="sm" className="bg-orange-600 hover:bg-orange-700">Cấp tài khoản</Button>
        </form>
        {msg && <p className="mt-3 text-xs font-semibold text-slate-700">{msg}</p>}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase">
            <tr>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Họ tên</th>
              <th className="px-4 py-3">Quyền</th>
              <th className="px-4 py-3">Trạng thái</th>
              <th className="px-4 py-3 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {list.map((s) => (
              <tr key={s.id}>
                <td className="px-4 py-3 font-mono">{s.email}</td>
                <td className="px-4 py-3">{s.name}</td>
                <td className="px-4 py-3 font-bold">{s.role === 'ADMIN' ? 'Super Admin' : s.role}</td>
                <td className="px-4 py-3">{s.isActive ? 'Đang hoạt động' : 'Đã khóa'}</td>
                <td className="px-4 py-3 text-right space-x-2">
                  {s.role !== 'ADMIN' && (
                    <>
                      <button type="button" onClick={() => resetPw(s)} className="px-2.5 py-1 rounded bg-slate-100 hover:bg-orange-50 font-semibold">Cấp lại mật khẩu</button>
                      <button type="button" onClick={() => patch(s.id, { isActive: !s.isActive }, s.isActive ? 'Đã khóa tài khoản' : 'Đã mở khóa')} className="px-2.5 py-1 rounded bg-slate-100 hover:bg-rose-50 font-semibold">
                        {s.isActive ? 'Khóa' : 'Mở khóa'}
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
