import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore, collection, addDoc, query, getDocs, doc, deleteDoc, updateDoc, getDoc, where, orderBy } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyAgX7l1hi-oDQWAxgcycX99BfLtUIdVbJc",
    authDomain: "yamakkkk.firebaseapp.com",
    projectId: "yamakkkk",
    storageBucket: "yamakkkk.appspot.com",
    messagingSenderId: "446603110518",
    appId: "1:446603110518:web:e083b46cc91860e42c1757"
};

const db = getFirestore(initializeApp(firebaseConfig));

window.tarifKaydet = async () => {
    const kategori = document.getElementById("kat").value;
    const metin = document.getElementById("metin").value;
    if(!metin) return alert("Boş bırakma!");
    await addDoc(collection(db, "tarifler"), { kategori, metin, notlar: "", videoUrl: "", tarih: new Date() });
    location.reload();
};

window.tarifleriGetir = async () => {
    const filtre = document.getElementById("filtre").value;
    const listeAlani = document.getElementById("listeAlani");
    let q = collection(db, "tarifler");
    if (filtre !== "hepsi") q = query(q, where("kategori", "==", filtre));
    else q = query(q, orderBy("tarih", "desc"));
    
    const snapshot = await getDocs(q);
    listeAlani.innerHTML = "";
    snapshot.forEach((d) => {
        listeAlani.innerHTML += `
            <div class="tarifsiz-card bg-white p-6 rounded-2xl cursor-pointer" onclick="detayModalAc('${d.id}')">
                <span class="text-[10px] font-bold text-indigo-600 uppercase bg-indigo-50 px-2 py-1 rounded-md">${d.data().kategori}</span>
                <p class="mt-4 text-slate-700">${d.data().metin.substring(0, 60)}...</p>
            </div>`;
    });
};

window.detayModalAc = async (id) => {
    const d = (await getDoc(doc(db, "tarifler", id))).data();
    document.getElementById("modal").innerHTML = `
        <div class="fixed inset-0 modal-backdrop flex items-center justify-center p-4 z-50">
            <div class="glass-morphism p-8 rounded-3xl w-full max-w-lg shadow-2xl">
                <h2 class="text-3xl font-black mb-4">${d.kategori}</h2>
                <p class="mb-6 bg-slate-50 p-4 rounded-xl">${d.metin}</p>
                <input id="vLink" value="${d.videoUrl || ''}" placeholder="Video Linki" class="w-full p-4 mb-3 border rounded-xl">
                <textarea id="mNot" class="w-full p-4 mb-6 border rounded-xl h-24">${d.notlar || ''}</textarea>
                <div class="flex gap-2">
                    <button onclick="guncelle('${id}')" class="flex-1 bg-indigo-600 text-white font-bold py-4 rounded-xl">KAYDET</button>
                    <button onclick="sil('${id}')" class="bg-red-50 text-red-600 font-bold px-6 rounded-xl">SİL</button>
                    <button onclick="document.getElementById('modal').innerHTML=''" class="bg-slate-100 font-bold px-6 rounded-xl">KAPAT</button>
                </div>
            </div>
        </div>`;
};

window.guncelle = async (id) => {
    await updateDoc(doc(db, "tarifler", id), { videoUrl: document.getElementById("vLink").value, notlar: document.getElementById("mNot").value });
    location.reload();
};

window.sil = async (id) => {
    if(confirm("Emin misin?")) {
        await deleteDoc(doc(db, "tarifler", id));
        location.reload();
    }
};

window.onload = tarifleriGetir;