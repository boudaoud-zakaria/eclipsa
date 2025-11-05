module.export = {
  apps:[{
    name :"eclipsa",
    script :"npm",
    args : "start",
    env : {
	PORT : 3002,
	NODE_ENv: "production"
    },
    cwd :"/root/eclipsa"
  }]
}

