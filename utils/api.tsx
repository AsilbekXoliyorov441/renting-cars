import next from "next";
import React from "react";

const api = async({url}:{url:string}) => {
  const res = await fetch(
    `https://ikpfkhvdwjrblaiyniru.supabase.co/rest/v1/${url}?select=*`,
    {
      headers: {
        apikey: "sb_publishable_SbG03902HzuTqSDtUIqsQQ_PE0BqWfA",
        Authorization:
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlrcGZraHZkd2pyYmxhaXluaXJ1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM2MzY2NTUsImV4cCI6MjA4OTIxMjY1NX0.hXUFHOlBAdIwh_ZDdpj2JkX9By56FTKrIkVOMldo13E",
        "Content-Type": "application/json",
      },
      next:{
        revalidate:120
      }
    },
  );

  const data = await res.json()

  return {data};
};

export default api;
