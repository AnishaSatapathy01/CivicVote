"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import CircularProgress from "@mui/material/CircularProgress";
import { ChevronLeft } from "lucide-react";
import { PARTY_STYLES } from "@/utils/partyColours";
import { useParams, useSearchParams } from "next/navigation";
import { commonApi } from "@/utils/commonApi";

interface PublicRecord {
  "Parliamentary Votes": number;
  "Committee Membership": number;
  "Debates Participated": number;
}

interface CandidateData {
  id: number;
  name: string;
  initials: string;
  party: string;
  partyBg: string;
  partyColor: string;
  isIncumbent: boolean;
  description: string;
  background: string;
  policyPositions: string[];
  publicRecord: PublicRecord | null;
  committeeMembership: string[];
}

const DEFAULT_PARTY_STYLE = { partyBg: "#F3F4F6", partyColor: "#374151" };

function mapCandidate(raw: unknown): CandidateData {
  
  const r = raw as any;

  const candidate =  r;
  const extra = r.extra ?? null; 

  const initials = candidate.name
    .trim()
    .split(" ")
    .map((p: string) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const partyStyle = PARTY_STYLES[candidate.party] ?? DEFAULT_PARTY_STYLE;

  return {
    id: candidate.id,
    name: candidate.name,
    initials,
    party: candidate.party,
    partyBg: partyStyle.partyBg,
    partyColor: partyStyle.partyColor,
    isIncumbent: candidate.position?.toLowerCase().includes("incumbent") ?? false,
    description: candidate.description,
    background: extra?.background ?? "",
    policyPositions: extra?.policy?.["Policy Position"] ?? [],
    publicRecord: extra?.public?.["Public Record"] ?? null,
    committeeMembership: extra?.public?.["Committee Membership"] ?? [],
  };
}

const COMPARISON_ROWS: { label: string; key: keyof CandidateData }[] = [
  { label: "Background", key: "background" },
  { label: "Description", key: "description" },
  { label: "Policy Positions", key: "policyPositions" },
  { label: "Public Record", key: "publicRecord" },
  { label: "Committees", key: "committeeMembership" },
];

export default function CompareCandidatesPage() {
  const { postCode } = useParams();
  const searchParams = useSearchParams();
  const election_id = searchParams.get("election_id");

  const [selected, setSelected] = useState<CandidateData[]>([]);
  const [allCandidates, setAllCandidates] = useState<CandidateData[]>([]);
  const [loadingAll, setLoadingAll] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await commonApi({
          url: `/candidate/${postCode}?election_id=${election_id}`,
        });

        console.log("API HIT!");
        console.log(data);

        
        const candidates = Array.isArray(data) ? data : data.data ?? [];
        setAllCandidates(candidates.map(mapCandidate));
      } catch {
        setAllCandidates([]);
      } finally {
        setLoadingAll(false);
      }
    };
    load();
  }, [postCode, election_id]);

  const available = allCandidates.filter((c) => !selected.find((s) => s.id === c.id));

  const handleSelectChange = (e: SelectChangeEvent<string>) => {
    const name = e.target.value;
    if (!name || selected.length >= 3) return;
    const candidate = allCandidates.find((c) => c.name === name);
    if (candidate) setSelected((prev) => [...prev, candidate]);
  };

  const removeCandidate = (id: number) => {
    setSelected((prev) => prev.filter((c) => c.id !== id));
  };

  const renderCell = (value: CandidateData[keyof CandidateData], key: keyof CandidateData) => {
    if (key === "publicRecord" && !value) {
      return <Typography className="text-sm text-slate-400 italic">First-time candidate</Typography>;
    }

    if (key === "publicRecord" && value && typeof value === "object") {
      const record = value as PublicRecord;
      return (
        <Box className="space-y-1">
          <Typography className="text-sm text-slate-600">
            <span className="font-semibold text-slate-800">Parliamentary Votes:</span>{" "}
            {record["Parliamentary Votes"]}
          </Typography>
          <Typography className="text-sm text-slate-600">
            <span className="font-semibold text-slate-800">Debates Participated:</span>{" "}
            {record["Debates Participated"]}
          </Typography>
          <Typography className="text-sm text-slate-600">
            <span className="font-semibold text-slate-800">Committee Membership:</span>{" "}
            {record["Committee Membership"]}
          </Typography>
        </Box>
      );
    }

    if (Array.isArray(value)) {
      return (
        <Box component="ul" className="list-none p-0 m-0 space-y-1">
          {(value as string[]).map((item) => (
            <Box component="li" key={item} className="flex items-start gap-2">
              <Box component="span" className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0 bg-slate-400" />
              <Typography className="text-sm text-slate-600">{item}</Typography>
            </Box>
          ))}
        </Box>
      );
    }

    return (
      <Typography className="text-sm text-slate-600 leading-relaxed">
        {String(value ?? "—")}
      </Typography>
    );
  };

  return (
    <Box className="min-h-screen bg-slate-50">
      <Box component="main" className="max-w-7xl mx-auto px-6 py-10">
        <Link href="/candidates" className="inline-flex items-center gap-1 text-sm text-slate-500 transition-colors mb-6">
          <ChevronLeft className="w-4 h-4" />
          Back to all candidates
        </Link>

        <Box className="mb-8">
          <Typography variant="h1" className="tracking-tight mb-1">Compare Candidates</Typography>
          <Typography variant="subtitle2" className="!text-[#6B7280]">
            Side-by-side comparison — no scoring, ranking, or recommendations
          </Typography>
          <Typography variant="subtitle1" className="!text-[#6B7280]">
            Cities of London and Westminster &bull; General Election
          </Typography>
        </Box>

        <Box className="space-y-5">
          <Paper variant="outlined" className="!bg-white rounded-lg p-6 shadow-sm border-slate-200">
            <Typography variant="h3" className="text-[20px]/[30px] text-slate-700 !mb-6">
              Select Candidates to Compare (up to 3)
            </Typography>

            <Box className="flex flex-wrap items-center gap-2">
              {loadingAll ? (
                <CircularProgress size={20} />
              ) : (
                selected.length < 3 && (
                  <Select
                    value=""
                    onChange={handleSelectChange}
                    displayEmpty
                    size="small"
                    className="text-sm text-slate-500 !rounded-lg bg-slate-50"
                    sx={{
                      fontSize: "0.875rem",
                      "& .MuiOutlinedInput-notchedOutline": { borderColor: "#e2e8f0" },
                    }}
                    renderValue={() => (
                      <Typography className="text-sm text-slate-500">Add candidate</Typography>
                    )}
                  >
                    {available.map((c) => (
                      <MenuItem key={c.id} value={c.name}>{c.name}</MenuItem>
                    ))}
                  </Select>
                )
              )}

              {selected.map((c) => (
                <Chip
                  key={c.id}
                  label={c.name}
                  onDelete={() => removeCandidate(c.id)}
                  variant="outlined"
                  className="text-sm font-medium text-slate-700 !bg-gray-100 border-slate-200 !rounded-lg"
                />
              ))}
            </Box>
          </Paper>

          {selected.length >= 2 && (
            <Box className="bg-blue-50 border border-blue-100 rounded-lg px-4 py-3">
              <Typography className="text-sm !text-[#1C398E]">
                <span className="font-semibold">Note:</span> This comparison presents factual information only. No scoring, ranking, or recommendations are provided.
              </Typography>
            </Box>
          )}

          {selected.length >= 2 && (
            <Paper variant="outlined" className="rounded-xl overflow-hidden !bg-[#F9FAFB] border-slate-200 shadow-sm">
              <Box
                className="grid border-b border-slate-200"
                style={{ gridTemplateColumns: `180px repeat(${selected.length}, 1fr)` }}
              >
                <Box className="p-5 flex items-center pb-6">
                  <Typography variant="h3">Comparison</Typography>
                </Box>

                {selected.map((c) => (
                  <Box key={c.id} className="p-5">
                    <Box
                      className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-base mb-3"
                      sx={{ background: "linear-gradient(135deg, #51A2FF 0%, #155DFC 100%) !important" }}
                    >
                      {c.initials}
                    </Box>
                    <Typography variant="h3" className="font-bold text-slate-900 text-base mb-1.5">
                      {c.name}
                    </Typography>
                    <Box className="flex flex-wrap items-center gap-1.5">
                      <Box
                        component="span"
                        className="px-2.5 py-0.5 rounded text-xs font-medium"
                        sx={{ backgroundColor: c.partyBg, color: c.partyColor }}
                      >
                        {c.party}
                      </Box>
                      {c.isIncumbent && (
                        <Box component="span" className="px-2.5 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-500">
                          Incumbent
                        </Box>
                      )}
                    </Box>
                  </Box>
                ))}
              </Box>

              {COMPARISON_ROWS.map(({ label, key }) => (
                <Box
                  key={label}
                  className="grid border-b border-slate-200 bg-white last:border-b-0"
                  style={{ gridTemplateColumns: `180px repeat(${selected.length}, 1fr)` }}
                >
                  <Box className="p-5 flex items-start bg-[#F9FAFB]">
                    <Typography variant="h3">{label}</Typography>
                  </Box>
                  {selected.map((c) => (
                    <Box key={c.id} className="p-5">
                      {renderCell(c[key], key)}
                    </Box>
                  ))}
                </Box>
              ))}
            </Paper>
          )}

          {selected.length < 2 && (
            <Paper variant="outlined" className="rounded-2xl p-12 items-center border-dashed !bg-[#F9FAFB] border-slate-200">
              <Typography variant="subtitle2" className="!text-[#6B7280]">
                Please select at least 2 candidates to compare.
              </Typography>
            </Paper>
          )}
        </Box>
      </Box>
    </Box>
  );
}