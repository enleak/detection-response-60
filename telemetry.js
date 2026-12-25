// Simplified training records. No network calls, vendor SDKs, or user input beyond settings.
(() => {
  'use strict';
  const profiles = [
    ['cloudtrail','AWS CloudTrail','Cloud API calls, assumed roles and denied reads. Simplified CloudTrail records.'],
    ['okta','Okta System Log','Sign-ins and app access, with session IDs and outcomes. Simplified System Log records.'],
    ['windows','Windows Security','Network and remote interactive logons (4624 and 4625). Simplified event records.'],
    ['sysmon','Sysmon','Process creation and network connections (1 and 3) linked by process GUID. Simplified events.'],
    ['entra','Microsoft Entra ID','Interactive sign-ins with application, device and error fields. Simplified sign-in records.'],
    ['falcon','CrowdStrike Falcon','Process and network events linked by agent and process ID. Simplified sensor records.'],
    ['github','GitHub audit log','Repository access and settings changes. Simplified organization audit records.'],
    ['kubernetes','Kubernetes audit','Namespace activity and authorization decisions. Simplified metadata-level audit events.']
  ];
  globalThis.telemetrySources = profiles.map(([id,title,description]) => ({id,title,description}));

  // Separate streams keep the same underlying activity when delivery noise is toggled.
  function stream(initial) {
    let s=initial;
    return n=>{
      s=(s+0x6D2B79F5)>>>0;
      let v=Math.imul(s^(s>>>15),s|1);
      v^=v+Math.imul(v^(v>>>7),v|61);
      return Math.floor(((v^(v>>>14))>>>0)*n/4294967296);
    };
  }
  const iso=ms=>new Date(ms).toISOString();
  const xmlTime=ms=>iso(ms).replace('T',' ').slice(0,-1);
  const pad=n=>String(n).padStart(3,'0');
  const hex=n=>n.toString(16).padStart(8,'0');
  const images=['report-viewer','file-sync','agent-monitor','daily-indexer','team-chat','update-service'];
  const regions=['us-east-1','eu-west-1','us-west-2'];
  const repos=['portal','design','inventory','reports','metrics','gateway'];
  const apps=['Team calendar','Finance portal','Issue tracker','Document library'];
  const teams=['finance','operations','engineering','support'];
  const browsers=['Chrome','Firefox','Edge'];
  const resources=['pods','configmaps','services','events'];
  const security='Microsoft-Windows-Security-Auditing';
  const sysmon='Microsoft-Windows-Sysmon';
  // Remove an otherwise populated property from each selected event.
  const optional={
    cloudtrail:'sourceIPAddress',okta:'client',windows:'EventData.WorkstationName',
    sysmon:'EventData.User',entra:'deviceDetail',falcon:'ComputerName',
    github:'actor_id',kubernetes:'sourceIPs'
  };

  function activity(source,seed) {
    const rand=stream(seed);
    const choose=a=>a[rand(a.length)];
    const guid=()=>{
      const a=hex(rand(4294967296)), b=hex(rand(4294967296)), c=hex(rand(4294967296)), d=hex(rand(4294967296));
      return a+'-'+b.slice(0,4)+'-4'+b.slice(5)+'-'+(8+rand(4)).toString(16)+c.slice(1,4)+'-'+c.slice(4)+d;
    };
    const userBase=rand(8000)+1000;
    const directory=Array.from({length:56},(_,i)=>{
      const user='staff'+(userBase+i);
      const node=(i%24)+1;
      return {user,login:user+'@corp.example',id:guid(),uid:10000+i,device:guid(),agent:guid().replaceAll('-',''),
        host:'WS-'+pad(i+1),workIP:'192.0.2.'+(i+10),ip:'198.51.100.'+node,
        region:choose(regions),browser:choose(browsers),team:choose(teams)};
    });
    const appIds=apps.map(()=>guid());
    let start=Date.UTC(2026,0,1,8)+rand(300)*86400000, sequence=0, groups=0;
    let session, steps, step;
    function nextGroup(){
      // Routine users are frequent; a smaller group retries or changes context.
      const u=directory[rand(rand(5)===0?directory.length:12)];
      const unusual=groups++%9===1 || rand(14)===0;
      const ip=unusual?'203.0.113.'+(10+rand(230)):u.ip;
      const image=choose(images)+'.exe';
      const app=rand(apps.length);
      const repo=rand(repos.length);
      const pid=1000+(groups%12000)*4;
      const started=start+1000*(8+rand(120));
      session={u,ip,unusual,started,image,app,repo,pid,proc:guid(),ppid:guid(),
        sid:guid(),target:choose(resources),instance:rand(90)+10,server:'srv-'+pad(1+rand(5))+'.corp.example',
        type:rand(4)===0?10:3,actor:rand(3)===0?'system:serviceaccount:'+u.team+':reporter':u.login,
        destinations:['203.0.113.'+(20+rand(100)),'192.0.2.'+(130+rand(80))]};
      steps=3+rand(4);
      step=0;
    }
    return () => {
      if(!session||step===steps)nextGroup();
      const {u,ip,unusual,started,image,app,repo,pid,proc,ppid,sid,target,instance,server,type,actor,destinations}=session;
      const j=step++;
      const ms=start=j===0?started:start+1000*(1+rand(9))+rand(1000);
      const time=iso(ms), id=guid();
      const first=j===0;
      const failed=unusual && j<steps-1;
      const remote=destinations[j%2];
      const srcPort=49152+rand(16000);
      const dstPort=unusual?8443:443;
      const record=++sequence;
      switch(source){
        case 'cloudtrail': {
          const kind=j===0?'DescribeInstances':choose(['DescribeVolumes','DescribeImages','DescribeTags','DescribeSnapshots','DescribeInstances']);
          return {
            eventVersion:'1.09',eventID:id,eventTime:time,eventSource:'ec2.amazonaws.com',eventName:kind,
            awsRegion:u.region,sourceIPAddress:ip,userAgent:choose(['aws-sdk-go-v2','aws-cli/2','console.amazonaws.com']),
            userIdentity:{type:'AssumedRole',principalId:'ROLE'+u.uid+':'+u.user,accountId:'000000000000',
              arn:'arn:aws:sts::000000000000:assumed-role/'+u.team+'-reader/'+u.user,
              sessionContext:{attributes:{creationDate:iso(started),mfaAuthenticated:unusual?'false':'true'}}},
            eventType:'AwsApiCall',managementEvent:true,readOnly:true,requestID:guid(),eventCategory:'Management',
            ...(failed?{errorCode:'Client.UnauthorizedOperation',errorMessage:'Operation denied by training policy.'}:{})
          };
        }
        case 'okta': {
          const opening=first||unusual;
          const targetId=appIds[app].replaceAll('-','').slice(0,17);
          return {uuid:id,published:time,eventType:opening?'user.session.start':'user.authentication.sso',
            severity:failed?'WARN':'INFO',actor:{id:'00u'+u.id.replaceAll('-','').slice(0,17),type:'User',alternateId:u.login},
            client:{ipAddress:ip,device:'Computer',userAgent:{browser:u.browser.toUpperCase(),os:'Windows 11'}},
            authenticationContext:{externalSessionId:failed?null:sid},transaction:{type:'WEB',id:guid()},
            outcome:{result:failed?'FAILURE':'SUCCESS',reason:failed?'INVALID_CREDENTIALS':null},
            target:opening?[]:[{id:'0oa'+targetId,type:'AppInstance',displayName:apps[app]}]};
        }
        case 'windows': {
          return {System:{Provider:{Name:security},EventID:failed?4625:4624,EventRecordID:record,
            TimeCreated:{SystemTime:time},Computer:server,Channel:'Security'},
            EventData:{TargetUserName:u.user,TargetDomainName:'CORP',LogonType:type,
              WorkstationName:u.host,IpAddress:ip,IpPort:srcPort,AuthenticationPackageName:'Negotiate',
              ...(failed?{Status:'0xC000006D',SubStatus:'0xC000006A'}:{TargetLogonId:'0x'+hex(6000+record)})}};
        }
        case 'sysmon': {
          return {System:{Provider:{Name:sysmon},EventID:first?1:3,EventRecordID:record,
            TimeCreated:{SystemTime:time},Computer:u.host+'.corp.example',Channel:'Microsoft-Windows-Sysmon/Operational'},
            EventData:{UtcTime:xmlTime(ms),ProcessGuid:'{'+proc+'}',ProcessId:pid,
              Image:'C:\\Program Files\\Workspace\\'+image,User:'CORP\\'+u.user,
              ...(first?{ParentProcessGuid:'{'+ppid+'}',ParentProcessId:612,ParentImage:'C:\\Windows\\explorer.exe'}:
                {Protocol:'tcp',Initiated:true,SourceIp:u.workIP,SourcePort:srcPort,DestinationIp:remote,DestinationPort:dstPort})}};
        }
        case 'entra': {
          return {id,createdDateTime:time,userId:u.id,userPrincipalName:u.login,appId:appIds[app],appDisplayName:apps[app],
            ipAddress:ip,correlationId:sid,isInteractive:true,clientAppUsed:'Browser',
            deviceDetail:{deviceId:u.device,displayName:u.host,operatingSystem:'Windows 11',browser:u.browser,isManaged:!unusual},
            status:failed?{errorCode:50126,failureReason:'Invalid credentials.'}:{errorCode:0,failureReason:null},
            conditionalAccessStatus:failed?'notApplied':'success'};
        }
        case 'falcon': {
          const trace=String(300000000000+groups);
          return {id,timestamp:String(ms),event_platform:'Win',event_simpleName:first?'ProcessRollup2':'NetworkConnectIP4',
            aid:u.agent,ComputerName:u.host,
            ...(first?{TargetProcessId:trace,RawProcessId:String(pid),FileName:image,
              ImageFileName:'\\Device\\HarddiskVolume3\\Program Files\\Workspace\\'+image,
              ParentBaseFileName:'explorer.exe',UserName:u.user,ProcessStartTime:String(ms/1000)}:
              {ContextProcessId:trace,LocalAddressIP4:u.workIP,LocalPort:String(srcPort),
                RemoteAddressIP4:remote,RemotePort:String(dstPort),Protocol:'6'})};
        }
        case 'github': {
          const verb=unusual?['repo.add_member','repo.update_member','repo.remove_member'][j%3]:choose(['git.fetch','git.clone','git.push']);
          return {_document_id:id,'@timestamp':ms,created_at:ms,action:verb,actor:'lab-'+u.user,actor_id:u.uid,
            org:'training-org',org_id:8000,repo:'training-org/'+repos[repo],repo_id:9100+repo,
            ...(unusual?{user:'lab-reviewer'+instance}:{transport_protocol_name:'https'})};
        }
        case 'kubernetes': {
          const verb=first?'list':'get',name=target.slice(0,-1)+'-'+instance;
          return {kind:'Event',apiVersion:'audit.k8s.io/v1',level:'Metadata',auditID:id,stage:'ResponseComplete',
            requestURI:'/api/v1/namespaces/'+u.team+'/'+target+(first?'':'/'+name),
            verb,user:{username:actor},sourceIPs:[ip],
            objectRef:{namespace:u.team,resource:target,apiVersion:'v1',...(first?{}:{name})},
            responseStatus:{code:failed?403:200},requestReceivedTimestamp:time,stageTimestamp:iso(ms+12+rand(320))};
        }
      }
    };
  }

  globalThis.makeTelemetry = function({source,count,seed,messy=false},progress){
    if(!profiles.some(p=>p[0]===source))throw new RangeError('Choose a log source.');
    if(!Number.isInteger(count)||count<10||count>150000)throw new RangeError('Choose 10 to 150,000 records.');
    if(!Number.isInteger(seed)||seed<1||seed>999999999)throw new RangeError('Choose a seed from 1 to 999999999.');
    const next=activity(source,seed), noise=stream(seed^0x31c4613d);
    const parts=[];
    let batch='', preview='', previous='', held='', duplicates=0, omissions=0, delayed=0;
    function emit(line){
      batch+=line+'\n';
      if(batch.length>524288){
        parts.push(new Blob([batch]));
        batch='';
      }
    }
    const [parent,child]=optional[source].split('.');
    for(let i=0;i<count;i++){
      const entry=next();
      if(!i)preview=JSON.stringify(entry,null,2);
      const roll=noise(1000);
      // Introduce all three issues even for a ten-record practice run.
      const issue=(!messy||!i||held)?'clean':
        (i===2?'omit':i===5?'duplicate':i===7?'late':i<10?'clean':
          roll<25?'duplicate':roll<80?'omit':roll<120?'late':'clean');
      if(issue==='omit'){
        if(child)delete entry[parent][child];else delete entry[parent];
        omissions++;
      }
      let line;
      if(issue==='duplicate'){line=previous;duplicates++;}
      else line=JSON.stringify(entry);
      if(issue==='late'&&i+1<count){held=line;delayed++;}
      else{
        emit(line);
        if(held){emit(held);held='';}
      }
      if(issue!=='omit')previous=line;
      if(progress&&(i+1)%2048===0)progress((i+1)/count);
    }
    if(batch)parts.push(batch);
    const blob=new Blob(parts,{type:'application/x-ndjson'});
    if(progress)progress(1);
    const stat=(n,label)=>n+' '+label+(n===1?'':'s');
    return {blob,preview,stats:messy?
      stat(duplicates,'duplicate')+' · '+stat(omissions,'missing field')+' · '+stat(delayed,'delayed event'):
      'In time order · No injected data issues'};
  };
})();
