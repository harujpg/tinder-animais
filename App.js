import React, { useMemo, useRef, useState } from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity, SafeAreaView, TextInput, ScrollView } from 'react-native';
import { MaskedTextInput } from 'react-native-mask-text';
import { Ionicons } from '@expo/vector-icons';

export default function App() {
  const [tab, setTab] = useState('atividade1');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Interação e Feedback</Text>
        <View style={styles.tabs}>
          <TouchableOpacity onPress={() => setTab('atividade1')} style={[styles.tabBtn, tab === 'atividade1' && styles.tabBtnActive]}>
            <Text style={[styles.tabText, tab === 'atividade1' && styles.tabTextActive]}>Atividade 1</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setTab('atividade2')} style={[styles.tabBtn, tab === 'atividade2' && styles.tabBtnActive]}>
            <Text style={[styles.tabText, tab === 'atividade2' && styles.tabTextActive]}>Atividade 2</Text>
          </TouchableOpacity>
        </View>
      </View>

      {tab === 'atividade1' ? <ActivityOne /> : <ActivityTwo />}
    </SafeAreaView>
  );
}

function ActivityOne() {
  const images = useMemo(
    () => [
      'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=800',
      'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800',
      'https://images.unsplash.com/photo-1560807707-8cc77767d783?w=800',
      'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800'
    ],
    []
  );

  const [index, setIndex] = useState(0);
  const [borderColor, setBorderColor] = useState('#ddd');
  const isAnimatingRef = useRef(false);

  function nextImage() {
    setIndex((prev) => (prev + 1) % images.length);
    setBorderColor('#ddd');
    isAnimatingRef.current = false;
  }

  function handleChoice(choice) {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setBorderColor(choice === 'like' ? '#22c55e' : '#ef4444');
    setTimeout(nextImage, 1000);
  }

  return (
    <View style={styles.contentWrap}>
      <Image source={{ uri: images[index] }} style={[styles.petImage, { borderColor }]} resizeMode="cover" />
      <View style={styles.buttonsRow}>
        <TouchableOpacity style={[styles.choiceBtn, styles.dislike]} onPress={() => handleChoice('dislike')}>
          <Ionicons name="close" size={24} color="#fff" />
          <Text style={styles.choiceText}>Não Gostei</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.choiceBtn, styles.like]} onPress={() => handleChoice('like')}>
          <Ionicons name="heart" size={24} color="#fff" />
          <Text style={styles.choiceText}>Gostei</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function ActivityTwo() {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const birthRef = useRef(null);
  const passRef = useRef(null);
  const confirmRef = useRef(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [emailValid, setEmailValid] = useState(null); // null = desconhecido, true/false após verificação
  const [phone, setPhone] = useState('');
  const [birth, setBirth] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const [species, setSpecies] = useState(null); // 'cachorro' | 'gato'
  const [sex, setSex] = useState(null); // 'macho' | 'femea'
  const [age, setAge] = useState(null); // 'filhote' | 'adulto' | 'idoso'
  const [size, setSize] = useState(null); // 'pequeno' | 'medio' | 'grande'

  function validateEmailFormat(value) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value);
  }

  function simulateAsyncEmailCheck(value) {
    setEmailValid(null);
    const formatted = value.trim();
    if (!validateEmailFormat(formatted)) {
      setEmailValid(false);
      return;
    }
    setTimeout(() => {
      // Simulação: todos os e-mails com domínio "teste.com" são inválidos
      const invalid = /@teste\.com$/i.test(formatted);
      setEmailValid(!invalid);
    }, 700);
  }

  function isBirthValid() {
    const [d, m, y] = birth.split('/').map((v) => parseInt(v, 10));
    if (!d || !m || !y || String(y).length !== 4) return false;
    const dt = new Date(y, m - 1, d);
    const valid = dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
    return valid && y <= new Date().getFullYear();
  }

  const allRequiredSelected = species && sex && age && size;
  const passwordsOk = password.length >= 6 && password === confirm;
  const formOk =
    name.trim().length >= 3 &&
    emailValid === true &&
    phone.replace(/\D/g, '').length >= 11 &&
    isBirthValid() &&
    passwordsOk &&
    allRequiredSelected;

  return (
    <ScrollView contentContainerStyle={styles.formWrap} keyboardShouldPersistTaps="handled">
      <Text style={styles.sectionTitle}>Seus Dados</Text>

      <TextInput
        ref={nameRef}
        style={styles.input}
        placeholder="Nome Completo"
        value={name}
        onChangeText={setName}
        returnKeyType="next"
        onSubmitEditing={() => emailRef.current?.focus()}
      />

      <TextInput
        ref={emailRef}
        style={[styles.input, emailValid === false && styles.inputError]}
        placeholder="E-mail"
        value={email}
        onChangeText={(t) => {
          setEmail(t);
          simulateAsyncEmailCheck(t);
        }}
        keyboardType="email-address"
        autoCapitalize="none"
        returnKeyType="next"
        onSubmitEditing={() => phoneRef.current?.focus()}
      />
      {email.length > 0 && (
        <Text style={styles.hint}>
          {emailValid === null ? 'Verificando e-mail...' : emailValid ? 'E-mail válido' : 'E-mail inválido'}
        </Text>
      )}

      <MaskedTextInput
        ref={phoneRef}
        mask="(99) 99999-9999"
        style={styles.input}
        placeholder="Celular"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={(text) => setPhone(text)}
        returnKeyType="next"
        onSubmitEditing={() => birthRef.current?.focus()}
      />

      <MaskedTextInput
        ref={birthRef}
        mask="99/99/9999"
        style={[styles.input, birth && !isBirthValid() && styles.inputError]}
        placeholder="Data de Nascimento (DD/MM/AAAA)"
        keyboardType="number-pad"
        value={birth}
        onChangeText={setBirth}
        returnKeyType="next"
        onSubmitEditing={() => passRef.current?.focus()}
      />

      <TextInput
        ref={passRef}
        style={styles.input}
        placeholder="Senha (mín. 6)"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        returnKeyType="next"
        onSubmitEditing={() => confirmRef.current?.focus()}
      />

      <TextInput
        ref={confirmRef}
        style={[styles.input, confirm.length > 0 && !passwordsOk && styles.inputError]}
        placeholder="Confirmar Senha"
        value={confirm}
        onChangeText={setConfirm}
        secureTextEntry
      />

      <Text style={styles.sectionTitle}>Preferências para Adoção</Text>

      <ToggleGroup
        label="Espécie"
        options={[
          { key: 'cachorro', label: 'Cachorro' },
          { key: 'gato', label: 'Gato' }
        ]}
        value={species}
        onChange={setSpecies}
      />

      <ToggleGroup
        label="Sexo"
        options={[
          { key: 'macho', label: 'Macho' },
          { key: 'femea', label: 'Fêmea' }
        ]}
        value={sex}
        onChange={setSex}
      />

      <ToggleGroup
        label="Idade"
        options={[
          { key: 'filhote', label: 'Filhote' },
          { key: 'adulto', label: 'Adulto' },
          { key: 'idoso', label: 'Idoso' }
        ]}
        value={age}
        onChange={setAge}
      />

      <ToggleGroup
        label="Porte"
        options={[
          { key: 'pequeno', label: 'Pequeno' },
          { key: 'medio', label: 'Médio' },
          { key: 'grande', label: 'Grande' }
        ]}
        value={size}
        onChange={setSize}
      />

      <TouchableOpacity style={[styles.primaryBtn, !formOk && styles.primaryBtnDisabled]} disabled={!formOk} onPress={() => alert('Pedido de adoção enviado!')}>
        <Ionicons name="paw" size={18} color="#fff" style={{ marginRight: 8 }} />
        <Text style={styles.primaryBtnText}>Quero Adotar!</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function ToggleGroup({ label, options, value, onChange }) {
  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={styles.groupLabel}>{label}</Text>
      <View style={styles.toggleRow}>
        {options.map((opt) => {
          const active = value === opt.key;
          return (
            <TouchableOpacity key={opt.key} onPress={() => onChange(opt.key)} style={[styles.toggleBtn, active && styles.toggleBtnActive]}>
              <Text style={[styles.toggleText, active && styles.toggleTextActive]}>{opt.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0b1220' },
  header: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#1e293b' },
  title: { color: '#e2e8f0', fontSize: 18, fontWeight: '600', marginBottom: 12 },
  tabs: { flexDirection: 'row', gap: 8 },
  tabBtn: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 10, backgroundColor: '#111827' },
  tabBtnActive: { backgroundColor: '#334155' },
  tabText: { color: '#94a3b8', fontWeight: '600' },
  tabTextActive: { color: '#f8fafc' },

  contentWrap: { flex: 1, padding: 16, alignItems: 'center', justifyContent: 'center' },
  petImage: { width: '100%', aspectRatio: 1, borderRadius: 16, borderWidth: 6, marginBottom: 16, backgroundColor: '#0f172a' },
  buttonsRow: { flexDirection: 'row', gap: 12 },
  choiceBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 12, paddingHorizontal: 16, borderRadius: 12 },
  like: { backgroundColor: '#22c55e' },
  dislike: { backgroundColor: '#ef4444' },
  choiceText: { color: '#fff', fontWeight: '700' },

  formWrap: { padding: 16 },
  sectionTitle: { color: '#f1f5f9', fontWeight: '700', fontSize: 16, marginTop: 8, marginBottom: 8 },
  input: { backgroundColor: '#0f172a', borderWidth: 1, borderColor: '#334155', color: '#e2e8f0', paddingHorizontal: 12, paddingVertical: 12, borderRadius: 10, marginBottom: 10 },
  inputError: { borderColor: '#ef4444' },
  hint: { color: '#94a3b8', marginTop: -6, marginBottom: 8 },
  groupLabel: { color: '#cbd5e1', marginBottom: 6 },
  toggleRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  toggleBtn: { paddingVertical: 10, paddingHorizontal: 12, borderRadius: 10, backgroundColor: '#111827' },
  toggleBtnActive: { backgroundColor: '#2563eb' },
  toggleText: { color: '#94a3b8', fontWeight: '600' },
  toggleTextActive: { color: '#fff' },
  primaryBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, paddingVertical: 14, borderRadius: 12, backgroundColor: '#16a34a', marginTop: 8 },
  primaryBtnDisabled: { backgroundColor: '#14532d' },
  primaryBtnText: { color: '#fff', fontWeight: '800', fontSize: 16 }
});