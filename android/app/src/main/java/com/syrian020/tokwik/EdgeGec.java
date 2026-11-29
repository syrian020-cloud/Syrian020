package com.syrian020.tokwik;

import java.nio.charset.StandardCharsets;

public class EdgeGec {
    static final String TOKEN = "6A5AA1D4EAFF4E9FB37E23D68491D6F4";

    static int rotr32(int x, int n) { return (x >>> n) | (x << (32 - n)); }
    static int rol16(int v) { return (v << 16) | (v >>> 16); }
    static int sm0(int x) { return rotr32(x, 7) ^ rotr32(x, 18) ^ (x >>> 3); }
    static int sm1(int x) { return rotr32(x, 17) ^ rotr32(x, 19) ^ (x >>> 10); }

    static final int[] SH_K = {
        0x428A2F98,0x71374491,0xB5C0FBCF,0xE9B5DBA5,0x3956C25B,0x59F111F1,0x923F82A4,0xAB1C5ED5,
        0xD807AA98,0x12835B01,0x243185BE,0x550C7DC3,0x72BE5D74,0x80DEB1FE,0x9BDC06A7,0xC19BF174,
        0xE49B69C1,0xEFBE4786,0x0FC19DC6,0x240CA1CC,0x2DE92C6F,0x4A7484AA,0x5CB0A9DC,0x76F988DA,
        0x983E5152,0xA831C66D,0xB00327C8,0xBF597FC7,0xC6E00BF3,0xD5A79147,0x06CA6351,0x14292967,
        0x27B70A85,0x2E1B2138,0x4D2C6DFC,0x53380D13,0x650A7354,0x766A0ABB,0x81C2C92E,0x92722C85,
        0xA2BFE8A1,0xA81A664B,0xC24B8B70,0xC76C51A3,0xD192E819,0xD6990624,0xF40E3585,0x106AA070,
        0x19A4C116,0x1E376C08,0x2748774C,0x34B0BCB5,0x391C0CB3,0x4ED8AA4A,0x5B9CCA4F,0x682E6FF3,
        0x748F82EE,0x78A5636F,0x84C87814,0x8CC70208,0x90BEFFFA,0xA4506CEB,0xBEF9A3F7,0xC67178F2};
    static final int[] SH_STATE = {0xFD9FBEA2,0x91243CE7,0xBE499094,0xCD2E1E0A,0x6C006F49,0x04BD35AB,0xFEB0A7E4,0x03EFFBD2};
    static final int[] SH_INIT = {0x6A09E667,0xBB67AE85,0x3C6EF372,0xA54FF53A,0x510E527F,0x9B05688C,0x1F83D9AB,0x5BE0CD19};
    static final int[] SH_SCHED = {
        0xEB24BF9E,0x1558691F,0xA0C09EE2,0x0CFA32BA,0xA622EE8C,0xD1DD9491,0xC0DD25A0,0xF9E70AB6,
        0xF0C31573,0x7058CE4E,0x7188E606,0x00E5AB33,0xD258B060,0x72766564};

    static void shExpand(int[] words, int first) {
        for (int i = first; i < 64; i++)
            words[i] = sm1(words[i-2]) + words[i-7] + sm0(words[i-15]) + words[i-16];
    }

    static int[] shRounds(int[] state, int[] words, int firstRound) {
        int a=state[0],b=state[1],c=state[2],d=state[3],e=state[4],f=state[5],g=state[6],h=state[7];
        for (int i = firstRound; i < 64; i++) {
            int kk = (firstRound == 14 && i == 14) ? 0xC9DC06A7 : SH_K[i];
            int S1 = rotr32(e,6) ^ rotr32(e,11) ^ rotr32(e,25);
            int ch = g ^ (e & (f ^ g));
            int t1 = h + S1 + ch + kk + words[i];
            int S0 = rotr32(a,2) ^ rotr32(a,13) ^ rotr32(a,22);
            int maj = (a & b) | (c & (a | b));
            int t2 = S0 + maj;
            h = g; g = f; f = e; e = d + t1; d = c; c = b; b = a; a = t1 + t2;
        }
        return new int[]{a,b,c,d,e,f,g,h};
    }

    static int be32(byte[] bytes, int off, int len) {
        int v = 0;
        for (int i = 0; i < len; i++) v = v * 256 + (bytes[off + i] & 0xff);
        return v;
    }

    static int[] shInit(byte[] data7) {
        int[] words = new int[64];
        words[14] = be32(data7, 0, 3);
        words[15] = be32(data7, 3, 4);
        for (int index = 16; index < 30; index++) {
            int value = SH_SCHED[index - 16];
            if (index - 2 >= 14) value += (index == 16) ? (sm1(words[index-2]) ^ 0x000B92C0) : sm1(words[index-2]);
            if (index - 7 >= 14) value += words[index - 7];
            if (index - 15 >= 14) value += (index == 29) ? (sm0(words[index-15]) ^ 0x059C0B80) : sm0(words[index-15]);
            words[index] = value;
        }
        words[30] = sm1(words[28]) + words[23] + sm0(words[15]) + words[14] + 0xC9DC06A7 - SH_K[14];
        shExpand(words, 31);
        int[] working = shRounds(SH_STATE.clone(), words, 14);
        int[] out = new int[8];
        for (int i = 0; i < 8; i++) out[i] = working[i] + SH_INIT[i];
        return out;
    }

    static byte[] customDigest(byte[] data) {
        int length = 57 + data.length;
        byte[] rest = new byte[data.length - 7];
        System.arraycopy(data, 7, rest, 0, rest.length);
        int padlen = (((55 - length) % 64) + 64) % 64;
        byte[] padded = new byte[rest.length + 1 + padlen + 8];
        System.arraycopy(rest, 0, padded, 0, rest.length);
        padded[rest.length] = (byte) 0x80;
        int bitlen = length * 8;
        for (int i = 0; i < 8; i++) { padded[padded.length - 1 - i] = (byte) (bitlen & 0xff); bitlen /= 256; }
        byte[] data7 = new byte[7];
        System.arraycopy(data, 0, data7, 0, 7);
        int[] state = shInit(data7);
        for (int off = 0; off < padded.length; off += 64) {
            int[] words = new int[64];
            for (int i = 0; i < 16; i++) words[i] = be32(padded, off + i * 4, 4);
            shExpand(words, 16);
            int[] working = shRounds(state.clone(), words, 0);
            for (int i = 0; i < 8; i++) state[i] += working[i];
        }
        byte[] out = new byte[32];
        for (int i = 0; i < 8; i++) {
            out[i*4] = (byte) ((state[i] >>> 24) & 0xff);
            out[i*4+1] = (byte) ((state[i] >>> 16) & 0xff);
            out[i*4+2] = (byte) ((state[i] >>> 8) & 0xff);
            out[i*4+3] = (byte) (state[i] & 0xff);
        }
        return out;
    }

    static final int[][] CS_COEFFS = {
        {0xE82E91B1,0xB32700D0},{0x44DE24C6,0x88DFF51D},{0x3BEB65BC,0x29514038},
        {0xC89C5933,0xB328CBDF},{0x8D1EC211,0xD405B4D5},{0x314EF5D5,0x26E55F3C},
        {0xE92491B1,0x607801C6},{0xF0A5B9D5,0x82B2C1FB},{0x06064CF3,0xFA51A3DA},
        {0xDA79FA60,0x207CC464},{0xBED20560,0x3C3C74F3},{0x89F9C9F8,0xD2D14B61},
        {0x35FA38C6,0xBB04A2C1},{0xCB49E3C6,0xC5626167}};

    static int[] wordsLE(byte[] buf) {
        int n = ((buf.length + 3) / 4) * 4;
        int cnt = n / 4;
        if (cnt % 2 == 1) cnt++;
        int[] out = new int[cnt];
        for (int i = 0; i < n; i += 4) {
            int b0 = i < buf.length ? buf[i] & 0xff : 0;
            int b1 = i+1 < buf.length ? buf[i+1] & 0xff : 0;
            int b2 = i+2 < buf.length ? buf[i+2] & 0xff : 0;
            int b3 = i+3 < buf.length ? buf[i+3] & 0xff : 0;
            out[i/4] = b0 | (b1 << 8) | (b2 << 16) | (b3 << 24);
        }
        return out;
    }

    static String cs64hash(byte[] dataBytes, byte[] digest) {
        int keyA = (digest[0] & 0xff) | ((digest[1] & 0xff) << 8) | ((digest[2] & 0xff) << 16) | ((digest[3] & 0xff) << 24);
        int keyB = (digest[4] & 0xff) | ((digest[5] & 0xff) << 8) | ((digest[6] & 0xff) << 16) | ((digest[7] & 0xff) << 24);
        keyA |= 1; keyB |= 1;
        int[] factors = {keyA * 0x82893933, keyB * 0x82893933};
        java.util.List<Integer> terms = new java.util.ArrayList<>();
        java.util.List<Integer> offsets = new java.util.ArrayList<>();
        for (int i = 0; i < CS_COEFFS.length; i++) {
            terms.add(CS_COEFFS[i][0] * factors[i % 2]);
            offsets.add(CS_COEFFS[i][1]);
        }
        byte[] data = new byte[dataBytes.length + 1];
        System.arraycopy(dataBytes, 0, data, 1, dataBytes.length);
        int[] wle = wordsLE(data);
        for (int i = 0; i < wle.length; i++) {
            int word = wle[i];
            int term = word * (i % 2 == 0 ? keyA : keyB);
            int off = rol16(word) * (i % 2 == 0 ? 0xEF0569FB : 0xC31713DB);
            if (i == 0) { term += 0xF2F90B1A * factors[0]; off += 0x0B1A0000; }
            terms.add(term); offsets.add(off);
        }
        int swap_acc = 0, swap_last = 0, state = 0, acc = 0;
        for (int i = 0; i < terms.size(); i += 2) {
            int x = terms.get(i), y = terms.get(i + 1);
            int tt = rol16(offsets.get(i) + x);
            int q = tt * 0x76F50F34;
            swap_acc += rol16(q) * 0xC3EFEA97 + q;
            tt = rol16(offsets.get(i + 1) + y);
            q = tt * 0x1881CE3C;
            swap_last = rol16(q) * 0x35BD1EC9 + q;
            swap_acc += swap_last;
            state = state * keyA + x;
            state = rol16(state) * 0xCF98B111;
            state = rol16(state) * 0x87085B9F;
            state = rol16(state) * 0x12CEB96D;
            state = rol16(state) * 0x257E1D83;
            acc += state;
            tt = state * keyB + y;
            tt = rol16(tt) * 0xA27416F5;
            tt = rol16(tt) * 0xD38396FF;
            state = rol16(rol16(tt) * 0x7C932B89) * 0xBFA49F69;
            acc += state;
        }
        int r0 = swap_last ^ state, r1 = swap_acc ^ acc;
        StringBuilder hex = new StringBuilder();
        for (int w : new int[]{r0, r1})
            for (int i = 0; i < 4; i++) hex.append(String.format("%02x", (w >>> (i * 8)) & 0xff));
        return hex.toString().toUpperCase();
    }

    public static String gecV2() {
        double ticks = System.currentTimeMillis() / 1000.0 + 11644473600.0;
        ticks -= ticks % 300;
        long t = Math.round(ticks * 1e7);
        byte[] dataBytes = (t + TOKEN).getBytes(StandardCharsets.UTF_8);
        byte[] digest = customDigest(dataBytes);
        StringBuilder hex = new StringBuilder();
        for (byte b : digest) hex.append(String.format("%02X", b & 0xff));
        return cs64hash(dataBytes, digest) + "-" + hex;
    }
}
